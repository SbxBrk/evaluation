
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f3() {
FuzzerInjectionPoint(6);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
            v4++;
FuzzerInjectionPoint(8);
            let [,v7,v8,v9] = [536870912,4];
FuzzerInjectionPoint(9);
            v7 === v7;
FuzzerInjectionPoint(10);
            v8 ?? v8;
FuzzerInjectionPoint(11);
            f2();
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return f2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f3();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v14 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v17 = /abc?/musg;
FuzzerInjectionPoint(22);
const v18 = /W/dsgi;
FuzzerInjectionPoint(23);
const v19 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(24);
function f20(a21, a22) {
FuzzerInjectionPoint(25);
    const v23 = a21.flags;
FuzzerInjectionPoint(26);
    v23.__proto__ = v23;
FuzzerInjectionPoint(27);
    return v14;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f20(v18);
FuzzerInjectionPoint(30);
f20(v17.__proto__);
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(32);
f20(v19);
FuzzerInjectionPoint(33);