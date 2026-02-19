
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString(f0, f0);
FuzzerInjectionPoint(3);
    const v6 = {

        valueOf(a4) {
FuzzerInjectionPoint(5);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v9 = v1.replace(/6(?:ab|cde)mabc|def|ghi?/vs, /l(?<!a)/vgy);
FuzzerInjectionPoint(10);
    const v11 = v9.split.constructor;
FuzzerInjectionPoint(11);
    try { v11(v9); } catch (e) {}
FuzzerInjectionPoint(12);
    return 127;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();