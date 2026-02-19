
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        [9.036557116181271]: -0.0,

        f: -0.0,

        e: 9.036557116181271,

        get b() {
FuzzerInjectionPoint(7);
            let v3 = this;
FuzzerInjectionPoint(8);
            return v3--;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function F6() {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    this.toJSON = f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C8 extends F6 {

}
FuzzerInjectionPoint(19);
const v9 = new C8();
FuzzerInjectionPoint(20);
JSON.toJSON = v9;
FuzzerInjectionPoint(21);
const v11 = JSON.stringify(JSON);
FuzzerInjectionPoint(22);
WeakSet[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(23);
function f15(a16, a17) {
FuzzerInjectionPoint(24);
    const v18 = { [WeakSet]: a17 };
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v21 = new Uint8Array(255);
FuzzerInjectionPoint(27);
v21.find(f15);
FuzzerInjectionPoint(28);
JSON.parse(v11);