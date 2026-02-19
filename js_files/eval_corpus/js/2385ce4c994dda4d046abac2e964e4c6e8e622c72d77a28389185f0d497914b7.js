
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        v4++;
FuzzerInjectionPoint(4);
        class C6 {

        }
FuzzerInjectionPoint(6);
        class C7 {

        }
FuzzerInjectionPoint(8);
        const v8 = [-249230.72820598073,-1.2631210480571219e+308,1.7976931348623157e+308,-771.9923312181168,0.477447607580999,86581.63109359401,694620.2735973692];
FuzzerInjectionPoint(9);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
            Number.isSafeInteger(v8);
FuzzerInjectionPoint(11);
            return a12;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        class C15 {

        }
FuzzerInjectionPoint(15);
        for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(16);
            C15["p" + v16] = v16;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        Symbol.for(C6);
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return a2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v21 = f0(f0, f0, f0);
FuzzerInjectionPoint(23);
const v22 = f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v22, v21, v22);