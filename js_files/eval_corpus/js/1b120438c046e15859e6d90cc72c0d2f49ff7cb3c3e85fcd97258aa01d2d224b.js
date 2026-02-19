
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /3\P{scx=Greek}/mg;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    ("unscopables").endsWith("unscopables");
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "unscopables";
FuzzerInjectionPoint(7);
    v4 = t0("unscopables");
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
    const t0 = "unscopables";
FuzzerInjectionPoint(11);
    t0("unscopables", v0, v4);
FuzzerInjectionPoint(12);
    } catch (e) {}
FuzzerInjectionPoint(13);
    const v10 = {

        0: 3.0,

        get a() {
FuzzerInjectionPoint(16);
            return "unscopables";
FuzzerInjectionPoint(17);
        },

        [3.0]: 3.0,

        0: -1000.0,

        __proto__: "unscopables",

        h: -1000.0,

        get e() {
FuzzerInjectionPoint(23);
            return v0;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v10[3];
FuzzerInjectionPoint(27);
    return f1;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f1();
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1();