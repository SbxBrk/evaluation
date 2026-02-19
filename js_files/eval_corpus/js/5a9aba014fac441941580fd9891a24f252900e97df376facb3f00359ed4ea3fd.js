
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.e = F0;
FuzzerInjectionPoint(8);
    this.c = a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f10(a11) {
FuzzerInjectionPoint(11);
    for (let [i21, i22] = (() => {
FuzzerInjectionPoint(12);
            const v14 = new BigInt64Array();
FuzzerInjectionPoint(13);
            let v15 = 0;
FuzzerInjectionPoint(14);
            function f16() {
FuzzerInjectionPoint(15);
                ({"length":v15,} = v14);
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f16();
FuzzerInjectionPoint(18);
            f16();
FuzzerInjectionPoint(19);
            %OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(20);
            f16();
FuzzerInjectionPoint(21);
            return [0, 10];
FuzzerInjectionPoint(22);
        })();

        i22;

        (() => {
FuzzerInjectionPoint(25);
            const v25 = i22--;
FuzzerInjectionPoint(26);
            v25 + v25;
FuzzerInjectionPoint(27);
        })()) {
FuzzerInjectionPoint(28);
        const v29 = i22 + i22;
FuzzerInjectionPoint(29);
        const v30 = { 536870889: v29 };
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    return a11;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const t32 = f10(f10);
FuzzerInjectionPoint(34);
t32();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(36);
f10();