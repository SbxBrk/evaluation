
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F5(a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v23 = {

    ...Date,

    get f() {
FuzzerInjectionPoint(10);
        super[F1];
FuzzerInjectionPoint(11);
        this[""] = F1;
FuzzerInjectionPoint(12);
        Date[F1] = F1;
FuzzerInjectionPoint(13);
        super.a;
FuzzerInjectionPoint(14);
        function* f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
            yield* Int8Array;
FuzzerInjectionPoint(16);
            return Int8Array;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v19 = f15();
FuzzerInjectionPoint(19);
        Object.defineProperty(Date, "c", { value: Date(Date) });
FuzzerInjectionPoint(20);
        try { F5.toArray(v19); } catch (e) {}
FuzzerInjectionPoint(21);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(22);
        return this;
FuzzerInjectionPoint(23);
    },

};
FuzzerInjectionPoint(25);
const v24 = { ...v23 };