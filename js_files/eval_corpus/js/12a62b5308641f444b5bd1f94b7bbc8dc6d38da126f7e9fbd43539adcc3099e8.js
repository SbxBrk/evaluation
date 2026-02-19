
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(2);
    function f10() {
FuzzerInjectionPoint(3);
        class C21 {

        }
FuzzerInjectionPoint(5);
        for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(6);
            continue;
FuzzerInjectionPoint(7);
            const v32 = Float32Array(-1073741824, 1000, a8);
FuzzerInjectionPoint(8);
            function F33(a35, a36, a37) {
FuzzerInjectionPoint(9);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
                this.propertyIsEnumerable(C21, v32);
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return Int16Array;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    ("p").search(f10);
FuzzerInjectionPoint(16);
    return a7;
FuzzerInjectionPoint(17);
}