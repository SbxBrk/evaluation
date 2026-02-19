
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v14 = {

        get f() {
FuzzerInjectionPoint(5);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(6);
            const v6 = ("g").constructor;
FuzzerInjectionPoint(7);
            const v7 = new v6();
FuzzerInjectionPoint(8);
            const v8 = { arguments: v7 };
FuzzerInjectionPoint(9);
            const v10 = d8.serializer;
FuzzerInjectionPoint(10);
            const t5 = v10.serialize;
FuzzerInjectionPoint(11);
            v10.deserialize(t5(v8));
FuzzerInjectionPoint(12);
            return v6;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C15 extends F0 {

}
FuzzerInjectionPoint(19);
const v16 = new C15();
FuzzerInjectionPoint(20);
JSON.toJSON = v16;
FuzzerInjectionPoint(21);
JSON.stringify(JSON);