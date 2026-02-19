
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,-0.0,-0.7734644733900851,-3.612648752089955,956.2230438660492,126416.39442845131,0.0,-1.762243810940576e+308,7.539464674389574,294206.4082624214];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    Object.defineProperty(this, "a", { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F1(F1, v0, v0);
FuzzerInjectionPoint(7);
d8.serializer.serialize(v6);
FuzzerInjectionPoint(8);