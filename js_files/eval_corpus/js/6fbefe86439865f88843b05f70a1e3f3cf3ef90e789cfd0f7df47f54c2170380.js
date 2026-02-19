
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        3: a2,

        [255](a4) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    const v8 = new Int8Array(255, 255, a2);
FuzzerInjectionPoint(8);
    for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(9);
        v8.join(a2);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const t10 = "function";
FuzzerInjectionPoint(12);
    t10[268435439] = WeakMap;
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(f1);
FuzzerInjectionPoint(16);
const v12 = f1(f1);
FuzzerInjectionPoint(17);
function f13(a14, a15) {
FuzzerInjectionPoint(18);
    const v17 = constructor();
FuzzerInjectionPoint(19);
    const v18 = v17.print(v17);
FuzzerInjectionPoint(20);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(21);
        const v21 = "p" + v19;
FuzzerInjectionPoint(22);
        v21 == v21;
FuzzerInjectionPoint(23);
        constructor[v21] = v19;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return v18;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f13(f1, 255);
FuzzerInjectionPoint(28);
f13();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(30);
f13();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1(v12);