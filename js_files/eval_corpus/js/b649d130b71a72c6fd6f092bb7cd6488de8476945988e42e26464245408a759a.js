
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        function f5(a6, a7) {
FuzzerInjectionPoint(5);
            for (let v8 = 0; v8 < 25; v8++) {
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            a6[16] = a6;
FuzzerInjectionPoint(8);
            return f5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        class C9 {

            constructor(a11, a12) {
FuzzerInjectionPoint(12);
                f5(this);
FuzzerInjectionPoint(13);
                %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
            }

        }
FuzzerInjectionPoint(16);
        new C9();
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return a2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v0.valueOf = f1;
FuzzerInjectionPoint(21);
function F15(a17, a18) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    Object.defineProperty(a17, "size", { value: v0 });
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F15(F15);
FuzzerInjectionPoint(26);
const v21 = new Set(v0);
FuzzerInjectionPoint(27);
try { v21.isDisjointFrom(F15); } catch (e) {}