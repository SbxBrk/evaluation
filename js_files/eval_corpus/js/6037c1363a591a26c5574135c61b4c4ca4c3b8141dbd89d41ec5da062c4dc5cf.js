
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    g;

    h = "1073741823";

    123;

    c = -4.221877022850638;

}
FuzzerInjectionPoint(7);
const v4 = new C3();
FuzzerInjectionPoint(8);
const v5 = new C3();
FuzzerInjectionPoint(9);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
    const v10 = {

        [C3]: a7,

        [a7]: "1073741823",

        ...v4,

        ...a7,

        2147483649: a9,

        a: a8,

        f: a9,

        b: a9,

    };
FuzzerInjectionPoint(20);
    return v10;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f6(v5);
FuzzerInjectionPoint(23);
const t21 = f6(v5);
FuzzerInjectionPoint(24);
t21[10000] += -875134.4412026193;