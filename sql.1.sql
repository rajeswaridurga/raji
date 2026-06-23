create table students1(
student_id int primary key,
name varchar(50),
age int,
course varchar(50)
);
select * from students1
insert into students1 (student_id,name,age,course)
values (1,'raji',21,'html')
insert into students1(student_id,name,age,course)
values (2,'jyo',20,'java')
select * from students1
insert into students1(student_id,name,age,course)
values (3,'mouni',20,'css')
select * from students1
update students1
set course='htmls'
where student_id=3;
select * from students1
