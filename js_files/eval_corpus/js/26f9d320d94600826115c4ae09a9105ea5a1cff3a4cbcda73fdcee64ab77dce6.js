
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    toString(a3) {
FuzzerInjectionPoint(3);
        return -526.6895613129201;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v4 = new C1();
FuzzerInjectionPoint(7);
const v6 = this.Float16Array;
FuzzerInjectionPoint(8);
SharedArrayBuffer[0] = v4;
FuzzerInjectionPoint(9);
const v9 = new Float64Array(SharedArrayBuffer);
FuzzerInjectionPoint(10);
v9.constructor = v6;
FuzzerInjectionPoint(11);
v9.slice();