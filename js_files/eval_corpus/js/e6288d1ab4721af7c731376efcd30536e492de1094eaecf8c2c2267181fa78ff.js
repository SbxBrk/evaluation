
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v6 = {

        set f(a5) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    const v7 = v6.__lookupSetter__;
FuzzerInjectionPoint(7);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(4n)?.constructor;
FuzzerInjectionPoint(10);
try {
FuzzerInjectionPoint(11);
const t0 = 4n;
FuzzerInjectionPoint(12);
t0(1391707564n);
FuzzerInjectionPoint(13);
} catch (e) {}
FuzzerInjectionPoint(14);
f2(4n);
FuzzerInjectionPoint(15);
f2(1391707564n);
FuzzerInjectionPoint(16);
-12 + -12;
FuzzerInjectionPoint(17);
47730 + 47730;
FuzzerInjectionPoint(18);
13 + 13;
FuzzerInjectionPoint(19);
let v20 = 4;
FuzzerInjectionPoint(20);
v20++;
FuzzerInjectionPoint(21);
[-65536,64191,1,-2,268435439,-59810];
FuzzerInjectionPoint(22);
const v23 = [127,-1065656546,512];
FuzzerInjectionPoint(23);
let v24;
FuzzerInjectionPoint(24);
try { v24 = v23.toString(); } catch (e) {}
FuzzerInjectionPoint(25);
v24.f = v24;
FuzzerInjectionPoint(26);
const v25 = [-6201,-284867102,1986475555,62365];
FuzzerInjectionPoint(27);
v25[1] = v25;
FuzzerInjectionPoint(28);
try { ("exec").substr(4n, "exec"); } catch (e) {}
FuzzerInjectionPoint(29);
"exec" == "exec";
FuzzerInjectionPoint(30);
function f30(a31, a32, a33) {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f30.arguments = f30;
FuzzerInjectionPoint(33);
const v34 = f30(1467691842n);
FuzzerInjectionPoint(34);
v34 ?? v34;
FuzzerInjectionPoint(35);
const v36 = f30();
FuzzerInjectionPoint(36);
v36 ?? v36;