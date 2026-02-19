
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        function f10() {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        function f15() {
FuzzerInjectionPoint(6);
            const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
            for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(8);
                function f18() {
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                gc({});
FuzzerInjectionPoint(11);
                v16.toPrimitive = f10;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f15();
FuzzerInjectionPoint(15);
        f15();
FuzzerInjectionPoint(16);
        f15();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C2();
FuzzerInjectionPoint(20);
new C2();
FuzzerInjectionPoint(21);
new C2();