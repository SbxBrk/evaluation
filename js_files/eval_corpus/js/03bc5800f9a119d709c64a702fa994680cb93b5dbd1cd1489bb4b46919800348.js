
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.6739534853748389,0.104819412673956,198799.24267160008,0.9456973419661008,0.0,664645.935860804,NaN,0.0];
FuzzerInjectionPoint(2);
const v3 = [-26551,-26551,[-2,65536,-712549247,-9007199254740990]];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        f4();
FuzzerInjectionPoint(6);
    } catch(e9) {
FuzzerInjectionPoint(7);
        const v10 = { ...v3 };
FuzzerInjectionPoint(8);
        const v12 = d8.serializer;
FuzzerInjectionPoint(9);
        const t8 = v12.serialize;
FuzzerInjectionPoint(10);
        v12.deserialize(t8(v10));
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v0["toSorted"](f4);
FuzzerInjectionPoint(14);