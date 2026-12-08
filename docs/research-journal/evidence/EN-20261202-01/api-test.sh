#!/bin/bash
# Kiểm thử API nhập vai trên DB SQLite thử (/tmp/api-test.db), dữ liệu giả: 2 giáo viên, 1 học sinh, 1 lớp. Không dùng dev.db thật.
U=localhost:3124/api/roleplay; S='Cookie: adaptive_session_token=tok-student'; T='Cookie: adaptive_session_token=tok-teacher'; O='Cookie: adaptive_session_token=tok-other'; J='Content-Type: application/json'
pass=0; fail=0
check(){ name=$1; want=$2; got=$3; if [ "$got" = "$want" ]; then echo "PASS $name (HTTP $got)"; pass=$((pass+1)); else echo "FAIL $name: mong đợi $want, nhận $got"; fail=$((fail+1)); fi; }
code(){ curl -s -o /tmp/body -w '%{http_code}' "$@"; }
check "chưa đăng nhập GET me" 401 $(code $U/me)
check "học sinh GET me" 200 $(code $U/me -H "$S")
check "giáo viên POST practices bị chặn" 403 $(code -X POST $U/practices -H "$T" -H "$J" -d '{"stationSlug":"infirmary","role":1}')
check "học sinh GET classes bị chặn" 403 $(code $U/classes -H "$S")
check "gian không tồn tại" 400 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"nope","role":1}')
check "ownLines sai" 400 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"infirmary","role":1,"ownLines":4,"answered":0,"micAnswers":0,"textAnswers":0,"correctAnswers":0}')
check "answered > ownLines" 400 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"infirmary","role":0,"ownLines":4,"answered":5,"avgScore":50,"micAnswers":5,"textAnswers":0,"correctAnswers":0}')
check "mic+text khác answered" 400 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"infirmary","role":0,"ownLines":4,"answered":2,"avgScore":60,"micAnswers":1,"textAnswers":0,"correctAnswers":0}')
check "avgScore mâu thuẫn correctAnswers" 400 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"infirmary","role":0,"ownLines":4,"answered":2,"avgScore":10,"micAnswers":2,"textAnswers":0,"correctAnswers":2}')
check "lượt hợp lệ vai B" 201 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"infirmary","role":1,"mode":"roleplay","peekCount":1,"durationSeconds":95,"ownLines":5,"answered":3,"avgScore":90,"micAnswers":2,"textAnswers":1,"correctAnswers":2}'); echo "   body: $(cat /tmp/body)"
check "lượt lặp vai B (pair, không nói)" 201 $(code -X POST $U/practices -H "$S" -H "$J" -d '{"stationSlug":"infirmary","role":1,"mode":"pair","peekCount":0,"ownLines":5,"answered":0,"micAnswers":0,"textAnswers":0,"correctAnswers":0}'); echo "   body: $(cat /tmp/body)"
code $U/me -H "$S" >/dev/null; echo "   me: $(python3 -c "import json;d=json.load(open('/tmp/body'));print(d['stamps'],d['totalStamps'],'/',d['totalRoles'],'sessions',d['totalSessions'],'rec',d['recommendation']['slug'],d['recommendation']['role'])")"
check "giáo viên GET classes" 200 $(code $U/classes -H "$T"); echo "   lớp: $(python3 -c "import json;d=json.load(open('/tmp/body'));c=d['classes'][0];s=c['students'][0];print(c['name'],s['totalStamps'],s['sessions'],s['avgMatch'],s['avgPoints'],s['peekCount'])")"
code $U/classes -H "$O" >/dev/null; echo "   giáo viên khác thấy $(python3 -c "import json;print(len(json.load(open('/tmp/body'))['classes']))") lớp"
python3 - <<'PY'
import sqlite3; c=sqlite3.connect('/tmp/api-test.db')
for r in c.execute("select lessonId,skill,total,percentage,independentRate,assessmentStatus from LessonAttempt order by completedAt"): print('   LessonAttempt',r)
PY
echo "TỔNG: $pass PASS, $fail FAIL"; [ $fail -eq 0 ]
