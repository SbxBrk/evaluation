
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6) {
FuzzerInjectionPoint(2);
    const v11 = {

        n(a8, a9, a10) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v11;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(f4, "toString", { writable: true, value: Symbol });
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    const v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(12);
        ~v16;
FuzzerInjectionPoint(13);
        v15 % v15;
FuzzerInjectionPoint(14);
        v15 || v15;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f14;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const t17 = f14();
FuzzerInjectionPoint(19);
new t17();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(21);
f14();