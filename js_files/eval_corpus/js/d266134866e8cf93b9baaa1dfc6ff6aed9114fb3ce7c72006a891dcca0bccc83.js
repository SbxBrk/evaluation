
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,1e-15,1e-15,-1000000000000.0,6.557500300250254,-4.0,4.0];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    const v5 = new ArrayBuffer();
FuzzerInjectionPoint(7);
    v5.transfer();
FuzzerInjectionPoint(8);
    d8.serializer.serialize(v5);
FuzzerInjectionPoint(9);
    return d8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1[Symbol.species] = f3;
FuzzerInjectionPoint(12);
v0.constructor = f1;
FuzzerInjectionPoint(13);
try { v0.concat(Symbol); } catch (e) {}
FuzzerInjectionPoint(14);