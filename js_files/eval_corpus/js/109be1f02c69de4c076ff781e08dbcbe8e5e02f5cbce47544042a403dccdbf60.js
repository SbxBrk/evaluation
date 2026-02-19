
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4.0,1e-15,1e-15,-1000000000000.0,6.557500300250254,-4.0,4.0];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return 4294967296;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v8 = new ArrayBuffer(211, { maxByteLength: 4294967296 });
FuzzerInjectionPoint(7);
    const v10 = d8.serializer;
FuzzerInjectionPoint(8);
    v10.serialize(v8);
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2[Symbol.species] = f4;
FuzzerInjectionPoint(12);
v1.constructor = f2;
FuzzerInjectionPoint(13);
try { v1.concat(4294967296, 4294967296); } catch (e) {}
FuzzerInjectionPoint(14);