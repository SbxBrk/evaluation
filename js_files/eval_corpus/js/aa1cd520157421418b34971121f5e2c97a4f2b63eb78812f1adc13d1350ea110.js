
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
new Int32Array(255);
FuzzerInjectionPoint(3);
new BigInt64Array();
FuzzerInjectionPoint(4);
-177079.08442995592 - -177079.08442995592;
FuzzerInjectionPoint(5);
6n * 6n;
FuzzerInjectionPoint(6);
const v16 = [-128,1,-4294967296];
FuzzerInjectionPoint(7);
try { v16.toReversed(); } catch (e) {}
FuzzerInjectionPoint(8);
try { Int16Array.from(610219641n); } catch (e) {}
FuzzerInjectionPoint(9);
function f23() {
FuzzerInjectionPoint(10);
    7 >>> 7;
FuzzerInjectionPoint(11);
    const v26 = new Int16Array();
FuzzerInjectionPoint(12);
    v26[0];
FuzzerInjectionPoint(13);
    v26[6];
FuzzerInjectionPoint(14);
    let v29 = 151;
FuzzerInjectionPoint(15);
    v29++;
FuzzerInjectionPoint(16);
    const v31 = new Uint32Array(0, 0, 0);
FuzzerInjectionPoint(17);
    v31.values();
FuzzerInjectionPoint(18);
    const v34 = new BigUint64Array();
FuzzerInjectionPoint(19);
    const v35 = v34.entries();
FuzzerInjectionPoint(20);
    try { new v35(); } catch (e) {}
FuzzerInjectionPoint(21);
    v16?.every;
FuzzerInjectionPoint(22);
    let v38;
FuzzerInjectionPoint(23);
    try { v38 = v34.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(24);
    try { v38.findIndex(); } catch (e) {}
FuzzerInjectionPoint(25);
    function f41(a42) {
FuzzerInjectionPoint(26);
        a42 ?? a42;
FuzzerInjectionPoint(27);
        const v44 = a42 % a42;
FuzzerInjectionPoint(28);
        v44 - v44;
FuzzerInjectionPoint(29);
        const v46 = {};
FuzzerInjectionPoint(30);
        v46.f = v46;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v47 = -(-4294967295);
FuzzerInjectionPoint(33);
    v47 + v47;
FuzzerInjectionPoint(34);
    const v49 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(35);
    class C50 {

    }
FuzzerInjectionPoint(37);
    const v51 = C50?.constructor;
FuzzerInjectionPoint(38);
    try { new v51(); } catch (e) {}
FuzzerInjectionPoint(39);
    const v53 = new C50();
FuzzerInjectionPoint(40);
    try { C50.__defineSetter__(); } catch (e) {}
FuzzerInjectionPoint(41);
    function f55(a56, a57) {
FuzzerInjectionPoint(42);
        a57 ?? a57;
FuzzerInjectionPoint(43);
        a56[16] = a56;
FuzzerInjectionPoint(44);
        const v61 = {

            f: a56,

            set e(a60) {
FuzzerInjectionPoint(47);
            },

            [a56]: v53,

        };
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    f55(C50);
FuzzerInjectionPoint(52);
    class C63 {

        constructor(a65, a66) {
FuzzerInjectionPoint(54);
            const t53 = this.e;
FuzzerInjectionPoint(55);
            t53(this);
FuzzerInjectionPoint(56);
            a65?.constructor;
FuzzerInjectionPoint(57);
            this.e(v49);
FuzzerInjectionPoint(58);
            %OptimizeFunctionOnNextCall(f55);
FuzzerInjectionPoint(59);
            f55(this);
FuzzerInjectionPoint(60);
        }

        e = f55;

    }
FuzzerInjectionPoint(63);
    try { C63.apply(); } catch (e) {}
FuzzerInjectionPoint(64);
    new C63();
FuzzerInjectionPoint(65);
    new C63();
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f23();
FuzzerInjectionPoint(68);
%PrepareFunctionForOptimization(f23);
FuzzerInjectionPoint(69);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(70);
f23();