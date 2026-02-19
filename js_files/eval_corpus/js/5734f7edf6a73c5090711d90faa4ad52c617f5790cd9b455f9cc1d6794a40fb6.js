
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
const v5 = [3485,3485];
FuzzerInjectionPoint(3);
const v7 = Reflect.apply(v3.fill, v3, v5);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return ([-689196.9022430313]).pop();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(8);
v7[3585] = v7;
FuzzerInjectionPoint(9);
const v17 = {

    toString(a14, a15) {
FuzzerInjectionPoint(11);
        a14.sort();
FuzzerInjectionPoint(12);
        return v3;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v17.toString(v3);