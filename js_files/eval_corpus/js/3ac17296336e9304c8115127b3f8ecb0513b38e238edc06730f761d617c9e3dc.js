
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = async (a2, a3, a4) => {
FuzzerInjectionPoint(2);
    const v6 = Array(139);
FuzzerInjectionPoint(3);
    class C7 {

        g = v6;

    }
FuzzerInjectionPoint(6);
    const v8 = new C7();
FuzzerInjectionPoint(7);
    d8.serializer.serialize(v8);
FuzzerInjectionPoint(8);
    try { undefined.filter(); } catch (e) {}
FuzzerInjectionPoint(9);
    return Symbol;
FuzzerInjectionPoint(10);
    await Proxy;
FuzzerInjectionPoint(11);
};
FuzzerInjectionPoint(12);
for (let v17 = 0; v17 < 100; v17++) {
FuzzerInjectionPoint(13);
    v1();
FuzzerInjectionPoint(14);
}