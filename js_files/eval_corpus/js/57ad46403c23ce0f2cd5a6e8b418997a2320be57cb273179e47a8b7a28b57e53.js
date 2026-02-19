
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f7() {
FuzzerInjectionPoint(2);
    return 23588;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F8(a10, a11, a12) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(7);
        function f17() {
FuzzerInjectionPoint(8);
            const v23 = {

                get g() {
FuzzerInjectionPoint(10);
                    return (3 || 6) || f7;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return F8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        ("p").search(f17);
FuzzerInjectionPoint(16);
        return a10;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Worker(f13);
FuzzerInjectionPoint(19);
}