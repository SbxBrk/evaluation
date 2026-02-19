
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    const v13 = {

        ...a6,

        get d() {
FuzzerInjectionPoint(5);
            return "test";
FuzzerInjectionPoint(6);
        },

        [a7]: a8,

        536870889: 40388n,

        10: f4,

        o(a11, a12) {
FuzzerInjectionPoint(11);
            return a11;
FuzzerInjectionPoint(12);
        },

        __proto__: a7,

        g: 1073741825n,

        b: 2147483649,

        268435441: a5,

        type: "test",

        maxByteLength: 2147483649,

        maxByteLength: 2147483649,

    };
FuzzerInjectionPoint(21);
    return a8;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function f14() {
FuzzerInjectionPoint(24);
    f4(20, 2147483649, 20);
FuzzerInjectionPoint(25);
    f4(20, 2147483649, 20);
FuzzerInjectionPoint(26);
    f4(20, 2147483649, 20);
FuzzerInjectionPoint(27);
    f4(20, 2147483649, 20);
FuzzerInjectionPoint(28);
    [-2.0,0.4687064970083057,1.7976931348623157e+308,2.0];
FuzzerInjectionPoint(29);
    return f14;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v21 = f14();
FuzzerInjectionPoint(32);
v21();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(34);
v21();