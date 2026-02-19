
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = new F2();
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 50; v5++) {
FuzzerInjectionPoint(8);
        function f7() {
FuzzerInjectionPoint(9);
            return BigUint64Array;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v8 = v5 < 9;
FuzzerInjectionPoint(12);
        v5 <= "bigint";
FuzzerInjectionPoint(13);
        try { v4(BigUint64Array, v8); } catch (e) {}
FuzzerInjectionPoint(14);
        v5++;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);