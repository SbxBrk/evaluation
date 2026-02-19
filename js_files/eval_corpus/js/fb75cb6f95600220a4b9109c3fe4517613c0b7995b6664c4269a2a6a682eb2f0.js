
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,0.5777935266737583,-1e-15,-1000000000.0];
FuzzerInjectionPoint(2);
const v1 = [NaN,-4.0];
FuzzerInjectionPoint(3);
function* f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = a5.toString();
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        const v8 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(7);
        const v9 = {};
FuzzerInjectionPoint(8);
        v9.c = v9;
FuzzerInjectionPoint(9);
        function f10(a11, a12) {
FuzzerInjectionPoint(10);
            return v8;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f10(v1, v6);
FuzzerInjectionPoint(13);
        const v15 = v0["values"](a3, f10, f10, ..."values");
FuzzerInjectionPoint(14);
        v15.__proto__ = v15;
FuzzerInjectionPoint(15);
        a5(v15, v9);
FuzzerInjectionPoint(16);
        yield v8;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return a4;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f2(v1, f2, v1);
FuzzerInjectionPoint(21);
let v19;
FuzzerInjectionPoint(22);
try { v19 = v18.toArray(v1); } catch (e) {}
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2(v19, v1, v18);
FuzzerInjectionPoint(25);