
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 1128554135;
FuzzerInjectionPoint(4);
    this.g = 1128554135;
FuzzerInjectionPoint(5);
    this.f = 1128554135;
FuzzerInjectionPoint(6);
    const v4 = new WeakSet();
FuzzerInjectionPoint(7);
    const v6 = { ...v4, __proto__: null };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
(-2444n).toLocaleString(-2444n);
FuzzerInjectionPoint(10);
const v9 = new F0();
FuzzerInjectionPoint(11);
const v10 = new F0();
FuzzerInjectionPoint(12);
new F0();
FuzzerInjectionPoint(13);
class C12 extends F0 {

    10 = v9;

    constructor(a14, a15) {
FuzzerInjectionPoint(16);
        super();
FuzzerInjectionPoint(17);
        const v20 = /a*b|c/vs;
FuzzerInjectionPoint(18);
        const v21 = v20.constructor;
FuzzerInjectionPoint(19);
        let v22;
FuzzerInjectionPoint(20);
        try { v22 = new v21(v20, -22035, v10, v21); } catch (e) {}
FuzzerInjectionPoint(21);
        const v24 = [0.6237383012941176,0.791343579867044,NaN,-1.0,-4.0,NaN];
FuzzerInjectionPoint(22);
        const v26 = 957373664n ^ 957373664n;
FuzzerInjectionPoint(23);
        function f27(a28) {
FuzzerInjectionPoint(24);
            function f29() {
FuzzerInjectionPoint(25);
                const v30 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(26);
                try { v30.keys(); } catch (e) {}
FuzzerInjectionPoint(27);
                const v33 = v30.fill(v30)[4];
FuzzerInjectionPoint(28);
                try { v33.copyWithin(v22, v24); } catch (e) {}
FuzzerInjectionPoint(29);
                const v35 = v30.pop();
FuzzerInjectionPoint(30);
                try { v35.keys(); } catch (e) {}
FuzzerInjectionPoint(31);
                v35[5];
FuzzerInjectionPoint(32);
                const v38 = v35[1];
FuzzerInjectionPoint(33);
                v38[5] = v38;
FuzzerInjectionPoint(34);
                const v39 = v38[1];
FuzzerInjectionPoint(35);
                try { v39.push(25613816); } catch (e) {}
FuzzerInjectionPoint(36);
                for (let v41 = 0; v41 < 5; v41++) {
FuzzerInjectionPoint(37);
                    v41 !== v41;
FuzzerInjectionPoint(38);
                }
FuzzerInjectionPoint(39);
                return f29;
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            const v43 = f29();
FuzzerInjectionPoint(42);
            try { v43.propertyIsEnumerable(v26); } catch (e) {}
FuzzerInjectionPoint(43);
            let v45;
FuzzerInjectionPoint(44);
            try { v45 = v43(); } catch (e) {}
FuzzerInjectionPoint(45);
            const v46 = v45.arguments;
FuzzerInjectionPoint(46);
            v46 ?? v46;
FuzzerInjectionPoint(47);
            const v48 = f29();
FuzzerInjectionPoint(48);
            try { new v48(); } catch (e) {}
FuzzerInjectionPoint(49);
        }
FuzzerInjectionPoint(50);
    }

}
FuzzerInjectionPoint(52);
function f50() {
FuzzerInjectionPoint(53);
    const v51 = {};
FuzzerInjectionPoint(54);
    for (let v52 = 0; v52 < 5; v52++) {
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
function f53() {
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
const v55 = `
FuzzerInjectionPoint(60);
    function f56() {
FuzzerInjectionPoint(61);
        return f56;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    /E(?:a{5,1000000}){3,1000000}[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/gi;
FuzzerInjectionPoint(64);
    ("10000").matchAll(f56);
FuzzerInjectionPoint(65);
`;
FuzzerInjectionPoint(66);
function f59() {
FuzzerInjectionPoint(67);
    const v60 = {};
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
v55.toLocaleUpperCase();
FuzzerInjectionPoint(70);
eval(v55);