
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        let v7 = v6++;
FuzzerInjectionPoint(4);
        v7--;
FuzzerInjectionPoint(5);
        const v9 = ("55855").repeat(a4);
FuzzerInjectionPoint(6);
        v9.slice(v7);
FuzzerInjectionPoint(7);
        v9.charCodeAt(v7);
FuzzerInjectionPoint(8);
        class C12 {

        }
FuzzerInjectionPoint(10);
        v9.slice(v9);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f2(1, f2);
FuzzerInjectionPoint(15);
t13();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();