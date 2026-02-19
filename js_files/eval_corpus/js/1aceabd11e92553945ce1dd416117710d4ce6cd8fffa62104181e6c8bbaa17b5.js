
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        h: -6.781424361430924,

        0: -6.781424361430924,

        f: -1000.0,

        [-6.781424361430924]: -6.781424361430924,

        1: -1000.0,

        __proto__: "unscopables",

        h: -1000.0,

        get e() {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();

let v8 = 0;
FuzzerInjectionPoint(17);
new Uint8Array(512);

new Uint16Array(224);
FuzzerInjectionPoint(19);
v8++;
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();