# Chạy từ thư mục gốc của dự án:  python tools/generate_roster.py
# Sửa danh sách PEOPLE bên dưới rồi chạy lại để thêm/bớt người.
# CẢNH BÁO: mỗi lần chạy, con số của mọi người sẽ bị bốc lại.
import hashlib, random, unicodedata, re, json
PEOPLE=[("Mai Tuan Khanh",["mai tuan khanh","tuan khanh","mai khanh","khanh"]),
("Phương Dung",["phuong dung","dung"]),
("Phạm Thu Hiền",["pham thu hien","thu hien","hien"]),
("Nguyễn Lân Phương Trúc",["nguyen lan phuong truc","lan phuong truc","phuong truc","lan phuong"]),
("Hậu Nguyễn",["hau nguyen","hau"]),
("Trần Ngọc",["tran ngoc","ngoc"]),
("Nguyễn Thị Trúc Quyên",["nguyen thi truc quyen","truc quyen","quyen"]),
("Ánh Nguyệt",["anh nguyet","nguyet"]),
("Nhi",["nhi"]),
("Anh Xuân",["anh xuan","xuan"])]
def norm(s):
    s=s.replace("đ","d").replace("Đ","d")
    s=unicodedata.normalize("NFD",s.lower())
    s="".join(c for c in s if unicodedata.category(c)!="Mn")
    return re.sub(r"[^a-z0-9]","",s)
nums=list(range(1,len(PEOPLE)+1)); random.SystemRandom().shuffle(nums)
roster=[]
for idx,((disp,al),n) in enumerate(zip(PEOPLE,nums)):
    for a in al:
        k=hashlib.sha256(("k|"+norm(a)).encode()).hexdigest()
        m=hashlib.sha256(("m|"+norm(a)).encode()).digest()[0]&15
        roster.append({"k":k,"v":n^m,"i":idx})
random.SystemRandom().shuffle(roster)
roster_js="// File này được tạo bởi tools/generate_roster.py. Đừng sửa tay.\n"
roster_js+="var ROSTER="+json.dumps(roster)+";var DISPLAY="+json.dumps([p[0] for p in PEOPLE],ensure_ascii=False)+";\n"
open("js/roster.js","w",encoding="utf-8").write(roster_js)
print("Đã tạo lại js/roster.js với",len(PEOPLE),"người. Số bí mật đã được bốc lại từ đầu.")
