
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function F3() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v5 = new F3();
FuzzerInjectionPoint(8);
    for (let i7 = 0;

        (() => {
FuzzerInjectionPoint(10);
            const v9 = i7 < 9;
FuzzerInjectionPoint(11);
            Object.defineProperty(C2, "f", { writable: true, configurable: true, value: i7 });
FuzzerInjectionPoint(12);
            return v9;
FuzzerInjectionPoint(13);
        })();

        i7++) {
FuzzerInjectionPoint(15);
        let v13;
FuzzerInjectionPoint(16);
        try { v13 = v5(i7, C2, C2); } catch (e) {}
FuzzerInjectionPoint(17);
        let v14;
FuzzerInjectionPoint(18);
        try { v14 = v1(i7); } catch (e) {}
FuzzerInjectionPoint(19);
        v14?.[v13];
FuzzerInjectionPoint(20);
        -9223372036854775808 & C2;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
}