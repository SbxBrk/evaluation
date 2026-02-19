
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /3\P{scx=Greek}/mg;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
    const t0 = "unscopables";
FuzzerInjectionPoint(6);
    v3 = t0("unscopables");
FuzzerInjectionPoint(7);
    } catch (e) {}
FuzzerInjectionPoint(8);
    v3 ?? v3;
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
    const t0 = "unscopables";
FuzzerInjectionPoint(11);
    t0("unscopables", v0, v3, "unscopables");
FuzzerInjectionPoint(12);
    } catch (e) {}
FuzzerInjectionPoint(13);
    const v9 = {

        h: 3.0,

        0: 3.0,

        f: 3.0,

        [3.0]: 3.0,

        0: -1000.0,

        __proto__: "unscopables",

        h: -1000.0,

        get e() {
FuzzerInjectionPoint(22);
            return f1;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    return v9;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();