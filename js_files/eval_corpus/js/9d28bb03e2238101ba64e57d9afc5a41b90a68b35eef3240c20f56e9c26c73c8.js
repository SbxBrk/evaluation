
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    get c() {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        let v4 = undefined;
FuzzerInjectionPoint(7);
        [v4,f3,...BigInt64Array] = f3;
FuzzerInjectionPoint(8);
    }

}