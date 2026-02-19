
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(223);
FuzzerInjectionPoint(2);
let v4 = 214;
FuzzerInjectionPoint(3);
new BigUint64Array(v4);
FuzzerInjectionPoint(4);
const v9 = [-128,1,-4294967296];
FuzzerInjectionPoint(5);
function f14() {
FuzzerInjectionPoint(6);
    const v16 = new Int16Array(7);
FuzzerInjectionPoint(7);
    let v17 = v16[6];
FuzzerInjectionPoint(8);
    v17--;
FuzzerInjectionPoint(9);
    let v19 = 151;
FuzzerInjectionPoint(10);
    v19++;
FuzzerInjectionPoint(11);
    const v21 = new Uint32Array(0, 0, 0);
FuzzerInjectionPoint(12);
    v21.values();
FuzzerInjectionPoint(13);
    const v24 = new BigUint64Array(0, 0, 0);
FuzzerInjectionPoint(14);
    const v25 = v24.entries();
FuzzerInjectionPoint(15);
    const v26 = v9?.every;
FuzzerInjectionPoint(16);
    try { v26(v25); } catch (e) {}
FuzzerInjectionPoint(17);
    let v28;
FuzzerInjectionPoint(18);
    try { v28 = v24.copyWithin(0, Int16Array); } catch (e) {}
FuzzerInjectionPoint(19);
    try { v28.findIndex(); } catch (e) {}
FuzzerInjectionPoint(20);
    function f31(a32) {
FuzzerInjectionPoint(21);
        const v33 = a32 % a32;
FuzzerInjectionPoint(22);
        v33 - v33;
FuzzerInjectionPoint(23);
        const v35 = {};
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    try { f31(); } catch (e) {}
FuzzerInjectionPoint(26);
    const v37 = -(-4294967295);
FuzzerInjectionPoint(27);
    v37 + v37;
FuzzerInjectionPoint(28);
    const v39 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(29);
    class C40 {

    }
FuzzerInjectionPoint(31);
    const v41 = new C40();
FuzzerInjectionPoint(32);
    const v42 = new C40();
FuzzerInjectionPoint(33);
    const v43 = new C40();
FuzzerInjectionPoint(34);
    function f44(a45, a46) {
FuzzerInjectionPoint(35);
        a46 ?? a46;
FuzzerInjectionPoint(36);
        a45[16] = a45;
FuzzerInjectionPoint(37);
        const v50 = {

            f: a45,

            set e(a49) {
FuzzerInjectionPoint(40);
            },

            [a45]: v42,

        };
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    f44(v41);
FuzzerInjectionPoint(45);
    class C52 {

        constructor(a54, a55) {
FuzzerInjectionPoint(47);
            this.e(v39);
FuzzerInjectionPoint(48);
            %OptimizeFunctionOnNextCall(f44);
FuzzerInjectionPoint(49);
            f44(this);
FuzzerInjectionPoint(50);
        }

        e = f44;

    }
FuzzerInjectionPoint(53);
    new C52(v43);
FuzzerInjectionPoint(54);
    new C52();
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f14();
FuzzerInjectionPoint(57);
%PrepareFunctionForOptimization(f14);
FuzzerInjectionPoint(58);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(59);
f14();
FuzzerInjectionPoint(60);
new Date(Uint16Array);
FuzzerInjectionPoint(61);
function f65() {
FuzzerInjectionPoint(62);
    new Uint32Array(104, 104, 104);
FuzzerInjectionPoint(63);
    new Uint16Array([-4096,4294967296]);
FuzzerInjectionPoint(64);
    v4--;
FuzzerInjectionPoint(65);
    Float64Array & 104;
FuzzerInjectionPoint(66);
    for (let v74 = 0; v74 < 5; v74++) {
FuzzerInjectionPoint(67);
        [-3.0,-Infinity,0.18799975444074957,-1.0,1.5380932269082126e+308,3.0,0.7391707212245339];
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f65();
FuzzerInjectionPoint(71);
f65();
FuzzerInjectionPoint(72);
%OptimizeMaglevOnNextCall(f65);
FuzzerInjectionPoint(73);
f65();