
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(SharedArrayBuffer);
FuzzerInjectionPoint(2);
const v4 = {};
FuzzerInjectionPoint(3);
new Uint8ClampedArray();
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    let v8 = -663532.7850352083;
FuzzerInjectionPoint(6);
    v8--;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = new WeakMap();
FuzzerInjectionPoint(9);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(11);
        v12.set(this);
FuzzerInjectionPoint(12);
        gc("async");
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C13();
FuzzerInjectionPoint(16);
const v22 = new C13();
FuzzerInjectionPoint(17);
const t16 = v22.constructor;
FuzzerInjectionPoint(18);
new t16();