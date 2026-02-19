
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9.893144153070736,1.3762502331640094e+308,0.05824757529679503,0.061332222177600926];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
const v4 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v9 = {

    [v4]: 1182,

    value: v3,

    get f() {
FuzzerInjectionPoint(10);
        this.value = this;
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return this;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v10 = { [Map]: v1, ...v9 };