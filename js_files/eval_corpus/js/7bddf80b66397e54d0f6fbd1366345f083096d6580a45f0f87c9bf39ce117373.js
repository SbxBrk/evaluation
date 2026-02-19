
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0.006747058553866703;
FuzzerInjectionPoint(3);
    const v6 = {

        c: 0.26466734924051094,

        __proto__: f0,

        0: f0,

        268435456: f0,

        f: v1,

        toString(a4, a5) {
FuzzerInjectionPoint(10);
            ({"h":v1,} = a5);
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();