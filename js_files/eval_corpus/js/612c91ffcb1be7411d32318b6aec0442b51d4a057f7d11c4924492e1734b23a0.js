
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 0.006747058553866703;
FuzzerInjectionPoint(3);
    const v7 = {

        c: 0.26466734924051094,

        __proto__: f1,

        0: f1,

        268435456: 177,

        f: v2,

        toString(a5, a6) {
FuzzerInjectionPoint(10);
            ({"h":v2,} = a6);
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new Uint32Array(f1());