
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = 128 & 128;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v5 = [536870912,4];
FuzzerInjectionPoint(6);
    v5.keys();
FuzzerInjectionPoint(7);
    for (let i9 = 0, i10 = 10;

        (() => {
FuzzerInjectionPoint(9);
            i10 + v2;
FuzzerInjectionPoint(10);
            const v12 = i9 + i9;
FuzzerInjectionPoint(11);
            v12 || v12;
FuzzerInjectionPoint(12);
            i9 && i9;
FuzzerInjectionPoint(13);
            return i9;
FuzzerInjectionPoint(14);
        })();

        ) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v19 = v5[7];
FuzzerInjectionPoint(18);
    v19 - v19;
FuzzerInjectionPoint(19);
    [162419025,-5978,-4294967296];
FuzzerInjectionPoint(20);
    [57916,-7591];
FuzzerInjectionPoint(21);
    const v24 = [-6,536870889];
FuzzerInjectionPoint(22);
    v24.concat();
FuzzerInjectionPoint(23);
    class C26 {

        #n(a28, a29, a30, a31) {
FuzzerInjectionPoint(25);
            return C26;
FuzzerInjectionPoint(26);
        }

    }
FuzzerInjectionPoint(28);
    try { C26.apply(null, null); } catch (e) {}
FuzzerInjectionPoint(29);
    C0.__defineSetter__;
FuzzerInjectionPoint(30);
    try { v24(); } catch (e) {}
FuzzerInjectionPoint(31);
    const v35 = new C26();
FuzzerInjectionPoint(32);
    const v36 = v35?.constructor;
FuzzerInjectionPoint(33);
    let v37;
FuzzerInjectionPoint(34);
    try { v37 = new v36(); } catch (e) {}
FuzzerInjectionPoint(35);
    const v38 = [-4.0,-646718.2019168509,1e-15,-255.1715831667492,-1000000.0,0.7089888262748146];
FuzzerInjectionPoint(36);
    new Uint32Array();
FuzzerInjectionPoint(37);
    function f41() {
FuzzerInjectionPoint(38);
        const v43 = ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(39);
        v43 >= v43;
FuzzerInjectionPoint(40);
        for (let v45 = 0; v45 < 5; v45++) {
FuzzerInjectionPoint(41);
            v45 - v45;
FuzzerInjectionPoint(42);
            let v47 = v37[v45];
FuzzerInjectionPoint(43);
            v47++;
FuzzerInjectionPoint(44);
            [];
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        const v52 = {

            ...v38,

            set b(a51) {
FuzzerInjectionPoint(49);
            },

        };
FuzzerInjectionPoint(51);
        v52[0] = v52;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    f41(v24);
FuzzerInjectionPoint(54);
    f41();
FuzzerInjectionPoint(55);
    f41();
FuzzerInjectionPoint(56);
    return f4;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f4();
FuzzerInjectionPoint(59);
const v57 = f4();
FuzzerInjectionPoint(60);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(61);
v57();