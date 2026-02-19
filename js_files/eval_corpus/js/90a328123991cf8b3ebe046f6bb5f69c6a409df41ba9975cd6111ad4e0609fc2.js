
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    a2 ?? a2;
FuzzerInjectionPoint(5);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(6);
            0 - 0;
FuzzerInjectionPoint(7);
            return [0, 10];
FuzzerInjectionPoint(8);
        })();

        -i7, i7 < i8;

        (() => {
FuzzerInjectionPoint(11);
            i8 / i8;
FuzzerInjectionPoint(12);
            const v14 = i7++;
FuzzerInjectionPoint(13);
            v14 + v14;
FuzzerInjectionPoint(14);
            new BigUint64Array(2098);
FuzzerInjectionPoint(15);
            let v20 = ([4,-61572,9,1957989437,1073741824,128,-2]).pop();
FuzzerInjectionPoint(16);
            v20 * v20;
FuzzerInjectionPoint(17);
            v20--;
FuzzerInjectionPoint(18);
            i8--;
FuzzerInjectionPoint(19);
        })()) {
FuzzerInjectionPoint(20);
        i7 >> i7;
FuzzerInjectionPoint(21);
        i8++;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f28() {
FuzzerInjectionPoint(24);
        return f28;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    try { f28.call(C0); } catch (e) {}
FuzzerInjectionPoint(27);
    try { new Array(Array); } catch (e) {}
FuzzerInjectionPoint(28);
    const v32 = Array();
FuzzerInjectionPoint(29);
    try { v32.pop(); } catch (e) {}
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);
f1();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(34);
f1();