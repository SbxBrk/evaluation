
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            0 - 0;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        i5 < i6;

        (() => {
FuzzerInjectionPoint(8);
            const v10 = i5++;
FuzzerInjectionPoint(9);
            v10 + v10;
FuzzerInjectionPoint(10);
            [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f15() {
FuzzerInjectionPoint(14);
        return f15;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    try { f15.call(f15, f15, f15, f15); } catch (e) {}
FuzzerInjectionPoint(17);
    function f17() {
FuzzerInjectionPoint(18);
        function f18() {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        let v21 = Math.floor(!f18);
FuzzerInjectionPoint(21);
        v21--;
FuzzerInjectionPoint(22);
        return f15;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v23 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(25);
    const v24 = { 3: v23 };
FuzzerInjectionPoint(26);
    f17();
FuzzerInjectionPoint(27);
    Array().pop();
FuzzerInjectionPoint(28);
    return f15;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
const v30 = f0();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(33);
f0(v30);