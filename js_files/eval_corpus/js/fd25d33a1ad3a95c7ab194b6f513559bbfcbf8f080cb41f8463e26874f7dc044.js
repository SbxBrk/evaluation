
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    16n > 16n;
FuzzerInjectionPoint(3);
    let v6 = 16n >> 16n;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    let v9 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(6);
    let v10;
FuzzerInjectionPoint(7);
    try { v10 = v9.grow(724637.1538278793); } catch (e) {}
FuzzerInjectionPoint(8);
    v10 ?? v10;
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(11);
            "p" + v16;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f12(a2, f0, f0);
FuzzerInjectionPoint(16);
    f12();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);