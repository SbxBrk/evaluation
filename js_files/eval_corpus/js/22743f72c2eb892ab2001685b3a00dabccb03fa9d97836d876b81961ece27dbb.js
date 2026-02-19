
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    function F6() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(5);
        const v9 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v9(); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new F6();
FuzzerInjectionPoint(9);
    new F6();
FuzzerInjectionPoint(10);
    const v13 = { [a2]: "string" };
FuzzerInjectionPoint(11);
    return "string";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
class C15 {

}
FuzzerInjectionPoint(16);
for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(17);
}