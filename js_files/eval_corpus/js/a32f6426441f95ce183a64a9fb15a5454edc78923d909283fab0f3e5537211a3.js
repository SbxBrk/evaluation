
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F6(a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v25 = {

    ...3233,

    get f() {
FuzzerInjectionPoint(10);
        super[F2];
FuzzerInjectionPoint(11);
        this[""] = F2;
FuzzerInjectionPoint(12);
        Date[F2] = F2;
FuzzerInjectionPoint(13);
        super[Date];
FuzzerInjectionPoint(14);
        super.a;
FuzzerInjectionPoint(15);
        function* f17(a18, a19, a20) {
FuzzerInjectionPoint(16);
            yield* Int8Array;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v21 = f17();
FuzzerInjectionPoint(19);
        Object.defineProperty(Date, "c", { value: Date(Date) });
FuzzerInjectionPoint(20);
        try { F6.toArray(v21); } catch (e) {}
FuzzerInjectionPoint(21);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(22);
        return F6;
FuzzerInjectionPoint(23);
    },

};
FuzzerInjectionPoint(25);
const v26 = { ...v25 };