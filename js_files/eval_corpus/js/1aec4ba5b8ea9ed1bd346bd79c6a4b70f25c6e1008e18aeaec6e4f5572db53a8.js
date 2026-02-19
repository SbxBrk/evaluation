
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 16n >> 16n;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    let v8 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(5);
    try { v8.grow(724637.1538278793); } catch (e) {}
FuzzerInjectionPoint(6);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(8);
            "p" + v14;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(a2, f0, f0);
FuzzerInjectionPoint(13);
    return f10();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v19 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0(v19, f0, v19);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);