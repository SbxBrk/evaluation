
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float64Array();
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    try { a6.trimLeft(); } catch (e) {}
FuzzerInjectionPoint(4);
    a6 == a6;
FuzzerInjectionPoint(5);
    "toString" == "toString";
FuzzerInjectionPoint(6);
    let v11;
FuzzerInjectionPoint(7);
    try { v11 = a6["toString"](a6, "toString", a6); } catch (e) {}
FuzzerInjectionPoint(8);
    try { v11.codePointAt(v4); } catch (e) {}
FuzzerInjectionPoint(9);
    return v11;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(12);
function f15(a16, a17) {
FuzzerInjectionPoint(13);
    const v18 = {

        [v4]: 246,

        ...BigUint64Array,

        a: a16,

        __proto__: v4,

        5: 246,

    };
FuzzerInjectionPoint(20);
    return v18;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f15(10, 10);
FuzzerInjectionPoint(23);
f15();
FuzzerInjectionPoint(24);
f15();