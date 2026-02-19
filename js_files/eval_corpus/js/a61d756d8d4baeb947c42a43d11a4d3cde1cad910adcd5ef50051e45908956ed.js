
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0;
FuzzerInjectionPoint(2);
v1 < 4;
FuzzerInjectionPoint(3);
v1++;
FuzzerInjectionPoint(4);
const v5 = [268435439];
FuzzerInjectionPoint(5);
const v8 = new Uint16Array(1024);
FuzzerInjectionPoint(6);
v8.reverse();
FuzzerInjectionPoint(7);
class C10 extends Uint16Array {

}
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    new BigUint64Array(v5);
FuzzerInjectionPoint(11);
} catch(e12) {
FuzzerInjectionPoint(12);
    e12.stack;
FuzzerInjectionPoint(13);
}