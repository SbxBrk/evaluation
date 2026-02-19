
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<a>)+/mudgiy;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = new WeakSet();
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    const v8 = [536870912,4];
FuzzerInjectionPoint(10);
    for (let i11 = 0, i12 = 10;

        (() => {
FuzzerInjectionPoint(12);
            try {
FuzzerInjectionPoint(13);
                f1();
FuzzerInjectionPoint(14);
            } catch(e14) {
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return i11;
FuzzerInjectionPoint(17);
        })();

        ) {
FuzzerInjectionPoint(19);
        v0[Symbol] = v6;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v20 = v8 ?? v8;
FuzzerInjectionPoint(22);
    const v21 = `
FuzzerInjectionPoint(23);
        v20[Symbol] = f3;
FuzzerInjectionPoint(24);
    `;
FuzzerInjectionPoint(25);
    eval();
FuzzerInjectionPoint(26);
    return eval;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f7();
FuzzerInjectionPoint(29);
f7();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(31);
f7();