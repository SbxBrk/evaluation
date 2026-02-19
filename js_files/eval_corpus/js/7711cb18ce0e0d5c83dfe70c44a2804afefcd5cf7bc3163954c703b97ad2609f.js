
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f2 });
FuzzerInjectionPoint(7);
    this.c = 4294967297;
FuzzerInjectionPoint(8);
    this.a = 4294967297;
FuzzerInjectionPoint(9);
    const v6 = new Int8Array(this);
FuzzerInjectionPoint(10);
    const v8 = {

        d: v6,

        ...this,

        maxByteLength: 4294967297,

        get f() {
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    const v10 = d8.serializer;
FuzzerInjectionPoint(19);
    const t18 = v10.serialize;
FuzzerInjectionPoint(20);
    v10.deserialize(t18(v8));
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F0();