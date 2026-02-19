
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F1();
FuzzerInjectionPoint(5);
class C4 {

    o(a6, a7) {
FuzzerInjectionPoint(7);
        super.e = undefined;
FuzzerInjectionPoint(8);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return f8;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v13 = f8();
FuzzerInjectionPoint(14);
        f8(f8, v13, v13);
FuzzerInjectionPoint(15);
    }

    static [v3];

}
FuzzerInjectionPoint(18);
const v16 = new Int32Array();
FuzzerInjectionPoint(19);
const v17 = [];
FuzzerInjectionPoint(20);
function f18() {
FuzzerInjectionPoint(21);
    const v20 = -4294967295 / -4294967295;
FuzzerInjectionPoint(22);
    v20 <= v20;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v22 = new f18();
FuzzerInjectionPoint(25);
v22.constructor(f18, v22, v22);
FuzzerInjectionPoint(26);
let v24 = -1.7976931348623157e+308;
FuzzerInjectionPoint(27);
v24--;
FuzzerInjectionPoint(28);
const v73 = {

    toString(a28, a29, a30, a31) {
FuzzerInjectionPoint(30);
        const v32 = this.flags;
FuzzerInjectionPoint(31);
        try { v32(); } catch (e) {}
FuzzerInjectionPoint(32);
        function f34(a35, a36, a37, a38) {
FuzzerInjectionPoint(33);
            const v39 = a38 ?? a38;
FuzzerInjectionPoint(34);
            v39 ?? v39;
FuzzerInjectionPoint(35);
            function F41(a43, a44) {
FuzzerInjectionPoint(36);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            const v46 = new Uint8Array();
FuzzerInjectionPoint(39);
            const v47 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(40);
            function f49(a50, a51, a52, a53) {
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            const v54 = f49(v17, -1199707794, v47);
FuzzerInjectionPoint(43);
            for (let v55 = 0; v55 < 10; v55++) {
FuzzerInjectionPoint(44);
                const v61 = {

                    toString(a57, a58, a59, a60) {
FuzzerInjectionPoint(46);
                    },

                };
FuzzerInjectionPoint(48);
                const v65 = {

                    [v55](a63, a64) {
FuzzerInjectionPoint(50);
                        a63 = v61;
FuzzerInjectionPoint(51);
                        return v46;
FuzzerInjectionPoint(52);
                    },

                };
FuzzerInjectionPoint(54);
                v65.c = v55;
FuzzerInjectionPoint(55);
                const t25 = {};
FuzzerInjectionPoint(56);
                t25.c = F41;
FuzzerInjectionPoint(57);
                const v67 = {};
FuzzerInjectionPoint(58);
                Math[v54 + v55] = v55;
FuzzerInjectionPoint(59);
            }
FuzzerInjectionPoint(60);
            const v70 = ({ ...this }).testRunner;
FuzzerInjectionPoint(61);
            try { v70.quit(); } catch (e) {}
FuzzerInjectionPoint(62);
        }
FuzzerInjectionPoint(63);
        f34();
FuzzerInjectionPoint(64);
    },

};
FuzzerInjectionPoint(66);
let v74 = 0;
FuzzerInjectionPoint(67);
while ((() => {
FuzzerInjectionPoint(68);
        const v76 = v74 < 30271;
FuzzerInjectionPoint(69);
        v16.f = 536870887;
FuzzerInjectionPoint(70);
        return v76;
FuzzerInjectionPoint(71);
    })()) {
FuzzerInjectionPoint(72);
    v74++;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
v73.toString();