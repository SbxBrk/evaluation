
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = `
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    class C7 {

    }
FuzzerInjectionPoint(8);
    const v8 = C7.propertyIsEnumerable(F0, F0, F0, a2);
FuzzerInjectionPoint(9);
    function f10(a11, a12) {
FuzzerInjectionPoint(10);
        return v5;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Int16Array[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(13);
    const v15 = { [Int16Array]: v8 };
FuzzerInjectionPoint(14);
    const v17 = d8.serializer;
FuzzerInjectionPoint(15);
    const t14 = v17.serialize;
FuzzerInjectionPoint(16);
    v17.deserialize(t14(v15));
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F0(F0, F0, F0);