
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v6 = {

        ...128,

        b: a4,

        get stack() {
FuzzerInjectionPoint(6);
            return a4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f3(-21386);
FuzzerInjectionPoint(12);
f3(-1791004343);
FuzzerInjectionPoint(13);
Object.defineProperty(v7, "c", { writable: true, configurable: true, enumerable: true, value: [0.45069189860140924,-657.1991469384695,-1000000000.0,5.0,6.502116939722477,5.0,-3.0,0.8324100719295768,4.4031122550538,-1.4190743785063986e+308] });