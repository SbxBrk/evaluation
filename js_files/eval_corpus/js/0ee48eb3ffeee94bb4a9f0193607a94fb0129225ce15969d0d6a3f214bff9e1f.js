
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v5 = [12,12];
FuzzerInjectionPoint(3);
const v7 = Reflect.apply(v3.fill, v3, v5);
FuzzerInjectionPoint(4);
v7[2892] = v7;
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    return ([-689196.9022430313]).pop();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(9);
v7[3585] = v7;
FuzzerInjectionPoint(10);
const v17 = {

    toString(a14, a15) {
FuzzerInjectionPoint(12);
        return a14.sort();
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v17.toString(v3);