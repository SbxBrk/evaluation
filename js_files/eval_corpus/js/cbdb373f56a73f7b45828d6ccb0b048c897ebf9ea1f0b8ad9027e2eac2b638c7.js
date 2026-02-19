
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v12 = {

        ...a5,

        get d() {
FuzzerInjectionPoint(5);
            return this;
FuzzerInjectionPoint(6);
        },

        [a6]: a7,

        536870889: 40388n,

        10: f3,

        o(a10, a11) {
FuzzerInjectionPoint(11);
            return a11;
FuzzerInjectionPoint(12);
        },

        __proto__: a6,

        g: 1073741825n,

        b: 2147483649,

        268435441: a4,

    };
FuzzerInjectionPoint(18);
    Object.defineProperty(v12, 11358n, { configurable: true, get: f3, set: f3 });
FuzzerInjectionPoint(19);
    return 1073741825n;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
function f14() {
FuzzerInjectionPoint(22);
    f3(20, 2147483649, 20);
FuzzerInjectionPoint(23);
    f3(20, 2147483649, 20);
FuzzerInjectionPoint(24);
    f3(20, 2147483649, 20);
FuzzerInjectionPoint(25);
    const v19 = f3(20, 2147483649, 20);
FuzzerInjectionPoint(26);
    d8.getExtrasBindingObject(d8, v19, d8, v19, 40388n).setContinuationPreservedEmbedderData(20);
FuzzerInjectionPoint(27);
    return f14;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v23 = f14();
FuzzerInjectionPoint(30);
v23();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(32);
v23();