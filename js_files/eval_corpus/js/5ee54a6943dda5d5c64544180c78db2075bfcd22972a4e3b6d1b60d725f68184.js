
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Int32Array();
FuzzerInjectionPoint(3);
    v4.lastIndexOf();
FuzzerInjectionPoint(4);
    try { Int16Array.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        switch (v8) {

            case 478:
FuzzerInjectionPoint(8);
                break;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v10 = new Int32Array(127);
FuzzerInjectionPoint(11);
        v10[3] = v10;
FuzzerInjectionPoint(12);
        Math.asinh();
FuzzerInjectionPoint(13);
        Math.exp();
FuzzerInjectionPoint(14);
        const v14 = Symbol.iterator;
FuzzerInjectionPoint(15);
        const v16 = {

            [v14]() {
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();