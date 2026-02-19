
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [9007199254740992] = 9007199254740992;

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
const v6 = new Float64Array(2);
FuzzerInjectionPoint(6);
const v9 = String.fromCodePoint(65536);
FuzzerInjectionPoint(7);
const v11 = Array(v6, Uint8Array, v2);
FuzzerInjectionPoint(8);
v11[8697] = v9;
FuzzerInjectionPoint(9);
new Int8Array(178088607);
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify(v11));