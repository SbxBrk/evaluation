
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v6 = new ArrayBuffer(316);
FuzzerInjectionPoint(4);
        const v8 = new Float32Array(v6, 316);
FuzzerInjectionPoint(5);
        super[[1059920129,10000,-50896,-1331739828,-65536,-11,-731,-5653,-58757]] = v8;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v10 = new C0(C0, C0);
FuzzerInjectionPoint(9);
d8.serializer.serialize(v10);