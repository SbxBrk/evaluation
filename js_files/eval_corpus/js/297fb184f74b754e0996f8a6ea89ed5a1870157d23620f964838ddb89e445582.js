
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Map();
FuzzerInjectionPoint(2);
v5.has();
FuzzerInjectionPoint(3);
const v7 = [141090.6947029864,0.9813931458951475,0.330651816612609,3.0,-1000000.0,-2.2250738585072014e-308,-815.3207999967728,-5.0,-279.13860034117556];
FuzzerInjectionPoint(4);
try { v7.slice(-43182860n, 1.2320337502513428e+308); } catch (e) {}
FuzzerInjectionPoint(5);
function f9() {
FuzzerInjectionPoint(6);
    const v10 = [536870912,4];
FuzzerInjectionPoint(7);
    try { v10.every(); } catch (e) {}
FuzzerInjectionPoint(8);
    for (let [i15, i16] = (() => {
FuzzerInjectionPoint(9);
            let v13 = 10;
FuzzerInjectionPoint(10);
            v13--;
FuzzerInjectionPoint(11);
            return [0, v13];
FuzzerInjectionPoint(12);
        })();

        i15;

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);
f9();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(20);
f9();